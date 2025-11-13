import { PropsWithChildren } from 'react';

export * from './Comment';

export interface ITextProps {
    value: string;
    name?: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

export interface IModalCommentProps extends PropsWithChildren {
    title?: string;
    textProps: ITextProps;
    handleModal: (event: string) => void;
}
