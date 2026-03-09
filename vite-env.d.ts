// Replaced manual process variable declaration with interface merging and NodeJS namespace augmentation
declare namespace NodeJS {
  interface ProcessEnv {
    [key: string]: string | undefined;
  }
  interface Process {
    env: ProcessEnv;
    cwd(): string;
  }
}

// Augment the global Process and ProcessEnv interfaces in case they are defined outside of NodeJS namespace
interface ProcessEnv {
  [key: string]: string | undefined;
}

interface Process {
  env: ProcessEnv;
  cwd(): string;
}

interface ImportMeta {
  readonly env: Record<string, any>;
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
