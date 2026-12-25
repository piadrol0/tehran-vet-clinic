/** Marks something that belongs to one or more choices (see components/ui/choices.tsx). `first` is the choice a page opens with. */
export const only = (choices: string, first: string) => ({ 'data-for': choices, hidden: !choices.split(' ').includes(first) });
