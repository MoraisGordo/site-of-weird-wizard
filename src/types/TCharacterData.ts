import { NovicePathsEnum, ExpertPathsEnum, MasterPathsEnum } from "./paths/pathsEnum";
import { TStats } from "./TStats";

export interface TCharacterData {
    name: string;
    level: number;
    health: number;
    maxHealth: number;
    bonusDamageDice: number;
    novicePath: NovicePathsEnum;
    expertPath: ExpertPathsEnum;
    masterPath: MasterPathsEnum;
    characterStats: TStats;
 
}