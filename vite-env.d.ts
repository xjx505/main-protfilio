// FIX: Replaced manual process variable declaration with interface merging and NodeJS namespace augmentation 
// to avoid "Cannot redeclare block-scoped variable 'process'" errors while ensuring process.env.API_KEY is typed.
declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
    [key: string]: string | undefined;
  }
  interface Process {
    env: ProcessEnv;
    cwd(): string;
  }
}

// Augment the global Process and ProcessEnv interfaces in case they are defined outside of NodeJS namespace
interface ProcessEnv {
  API_KEY: string;
  [key: string]: string | undefined;
}

interface Process {
  env: ProcessEnv;
  cwd(): string;
}

interface ImportMeta {
  readonly env: Record<string, any> & {
    readonly VITE_FIREBASE_API_KEY: string;
    readonly VITE_GEMINI_API_KEY: string;
  };
}

declare module 'meshline' {
  import { BufferGeometry, Material } from 'three';

  export class MeshLineGeometry extends BufferGeometry {
    constructor();
    setPoints(points: Array<number> | Float32Array): void;
  }

  export class MeshLineMaterial extends Material {
    constructor(parameters?: any);
    color: any;
    depthTest: boolean;
    resolution: any;
    useMap: any;
    map: any;
    repeat: any;
    lineWidth: number;
    sizeAttenuation: any;
    dashArray: any;
    dashOffset: any;
    dashRatio: any;
    transparent: boolean;
    side: any;
  }
}