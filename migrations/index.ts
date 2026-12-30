import * as migration_20261230_085650_init from './20261230_085650_init';
import * as migration_20261230_091701_content from './20261230_091701_content';
import * as migration_20261230_101545_minutes from './20261230_101545_minutes';

export const migrations = [
  {
    up: migration_20261230_085650_init.up,
    down: migration_20261230_085650_init.down,
    name: '20261230_085650_init',
  },
  {
    up: migration_20261230_091701_content.up,
    down: migration_20261230_091701_content.down,
    name: '20261230_091701_content',
  },
  {
    up: migration_20261230_101545_minutes.up,
    down: migration_20261230_101545_minutes.down,
    name: '20261230_101545_minutes'
  },
];
