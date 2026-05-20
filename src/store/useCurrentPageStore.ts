import {create} from 'zustand';
import { PagesEnum } from '../types/enums/pagesEnum'; 

type CurrentPageStore = {
    currentPage: PagesEnum;
    setCurrentPage: (page: PagesEnum) => void;
}

export const useCurrentPageStore = create<CurrentPageStore>((set) => ({
    currentPage: PagesEnum.GENERAL,

    setCurrentPage: (page: PagesEnum) => set({currentPage: page}),
}));