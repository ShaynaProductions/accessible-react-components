
export interface BaseProps {
    /**
     *  classnames to pass
     */
    className?: string;

    /**
     * The element's unique identifier. See <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id">MDN</a>
     */
    id?: string;
}

export type PressEvent<T> =
    React.KeyboardEvent<T> | React.TouchEvent<T> | React.MouseEvent<T>;
