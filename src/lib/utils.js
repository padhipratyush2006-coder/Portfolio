import {clsx} from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...inputs) => {  /* cn means clssname*/
    return twMerge(clsx(inputs));
};