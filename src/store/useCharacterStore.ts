import {create} from 'zustand';
import { ExpertPathsEnum, MasterPathsEnum, NovicePathsEnum } from '../types/paths/pathsEnum';
import { TCharacterData } from '../types/TCharacterData';
import { TStats } from '../types/TStats';

type CharacterStore = TCharacterData & {
    setName: (name: string) => void
    setLevel: (level: number) => void
    setHealth: (health: number) => void
    setMaxHealth: (maxHealth: number) => void
    setBonusDamageDice: (bonusDamageDice: number) => void
    setNovicePath: (novicePath: NovicePathsEnum) => void
    setExpertPath: (expertPath: ExpertPathsEnum) => void
    setMasterPath: (masterPath: MasterPathsEnum) => void
    setStats: (stats: TStats) => void
}

export const useCharacterStore = create<CharacterStore>((set) => ({
    name: "",
    level: 1,
    health: 0,
    maxHealth: 0,
    bonusDamageDice: 1,
    novicePath: NovicePathsEnum.NONE,
    expertPath: ExpertPathsEnum.NONE,
    masterPath: MasterPathsEnum.NONE,
    characterStats : {
        dexterity: 0,
        intelligence: 0,
        strength: 0,
        wisdom: 0,
        perception: 0,
        speed: 0,
        initiative: 0
    },

    setName: (name) => set({ name }),
    setLevel: (level) => set({ level }),
    setHealth: (health) => set({ health }),
    setMaxHealth: (maxHealth) => set({ maxHealth }),
    setBonusDamageDice: (bonusDamageDice) => set({ bonusDamageDice }),
    setNovicePath: (novicePath) => set({ novicePath }),
    setExpertPath: (expertPath) => set({ expertPath }),
    setMasterPath: (masterPath) => set({ masterPath }),
    setStats: (characterStats) => set({characterStats}),
}));