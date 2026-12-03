#!/usr/bin/env node
// Entry point for `npx proposal-md`. A thin wrapper: the engine lives inside the
// skill folder, so a skill installed on its own carries the same CLI.
import { main } from '../skills/proposal-md/scripts/proposal-md.mjs';

main();
