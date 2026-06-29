import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(userName: string) {
    let config = readConfig();
    config.currentUserName = userName;
    writeConfig(config);
}

export function readConfig(): Config {
    const configPath = getConfigFilePath();
    if (!fs.existsSync(configPath)) {
        const defaultConfig: Config = {
            dbUrl: "mongodb://localhost:27017",
            currentUserName: ""
        };
        writeConfig(defaultConfig);
        return defaultConfig;
    }
    const configData = fs.readFileSync(configPath, "utf-8");
    const rawConfig = JSON.parse(configData);
    return validateConfig(rawConfig);
}

function writeConfig(config: Config) {
    const configPath = getConfigFilePath();
    const configData = {
        db_url: config.dbUrl,
        current_user_name: config.currentUserName ?? ''
    };
    fs.writeFileSync(configPath, JSON.stringify(configData, null, 2), "utf-8");
}

function getConfigFilePath(): string {
    let homeDir = os.homedir();
    return path.join(homeDir, ".gatorconfig.json");
}

function validateConfig(rawConfig: any): Config {
    if (typeof rawConfig !== "object" || rawConfig === null) {
        throw new Error("Invalid configuration format.");
    }

    if (typeof rawConfig.db_url !== "string") {
        throw new Error("Invalid configuration format: dbUrl must be a string.");
    }

    if (rawConfig.current_user_name !== undefined && typeof rawConfig.current_user_name !== "string") {
        throw new Error("Invalid configuration format: currentUserName must be a string.");
    }

    const config: Config = {
        dbUrl: rawConfig.db_url,
        currentUserName: rawConfig.current_user_name ?? ''
    };

    return config;
}