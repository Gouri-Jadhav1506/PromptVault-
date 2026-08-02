/// <reference path="../.astro/types.d.ts" />

declare module 'node:sqlite' {
  export class DatabaseSync {
    constructor(path: string);
    exec(sql: string): void;
    prepare(sql: string): {
      run(...params: any[]): any;
      get(...params: any[]): any;
      all(...params: any[]): any[];
    };
  }
}

declare module 'node:path' {
  const path: {
    resolve(...paths: string[]): string;
    join(...paths: string[]): string;
    extname(path: string): string;
  };
  export default path;
}

declare namespace NodeJS {
  interface Process {
    cwd(): string;
    env: Record<string, string | undefined>;
  }
}

declare const process: NodeJS.Process;
