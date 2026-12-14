import * as migration_20261214_101527 from './20261214_101527';
import * as migration_20261214_155409 from './20261214_155409';

export const migrations = [
  {
    up: migration_20261214_101527.up,
    down: migration_20261214_101527.down,
    name: '20261214_101527',
  },
  {
    up: migration_20261214_155409.up,
    down: migration_20261214_155409.down,
    name: '20261214_155409'
  },
];
