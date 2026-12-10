
import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import { defineConfig } from "prisma/config";

config({
  path: fileURLToPath(new URL("../../.env", import.meta.url)),
});

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Variável de ambiente obrigatória ausente: ${name}`);
  }

  return value;
}

const database = requireEnv("POSTGRES_DB");
const user = requireEnv("POSTGRES_USER");
const password = requireEnv("POSTGRES_PASSWORD");
const port = requireEnv("POSTGRES_PORT");

const databaseUrl =
  `postgresql://${encodeURIComponent(user)}:` +
  `${encodeURIComponent(password)}@127.0.0.1:${port}/` +
  `${encodeURIComponent(database)}`;

export default defineConfig({
  schema: "prisma/schema",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: databaseUrl,
  },
});
