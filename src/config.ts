import { readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export type Config = {
  dbUrl: string;
  currentUserName: string;
};

export const setUser = (username: string) => {
  const cfg = readConfig();
  cfg.currentUserName = username;
  writeConfig(cfg);
};

export const readConfig = (): Config => {
  const rawConfig = JSON.parse(readFileSync(getConfigFilePath(), 'utf-8'));
  return validateConfig(rawConfig);
};

const getConfigFilePath = (): string => {
  return path.join(os.homedir(), '.gatorconfig.json');
};

const writeConfig = (cfg: Config): void => {
  const jsonForm = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };
  writeFileSync(getConfigFilePath(), JSON.stringify(jsonForm));
};

const validateConfig = (rawConfig: any): Config => {
  if (!rawConfig || typeof rawConfig.db_url !== 'string') {
    throw new Error('Invalid config');
  }

  if (
    'current_user_name' in rawConfig &&
    typeof rawConfig.current_user_name !== 'string'
  ) {
    throw new Error('Invalid username');
  }

  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name ?? '',
  };
};
