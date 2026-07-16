import type { ReactNode } from 'react';
import { Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { cn } from '@/lib/utils';

/**
 * `as` carries the semantic heading level rather than the tag: on web
 * (react-native-web) it renders a real h1-h6, on native it is announced as a
 * header at that level. Styling stays owned by the component you pick.
 */
export type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

export interface TypographyProps extends Omit<TextProps, 'style' | 'children'> {
  className?: string;
  children?: ReactNode;
  style?: StyleProp<TextStyle>;
  as?: TypographyElement;
}

const HEADING_LEVEL: Record<string, number> = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 };

function semantics(as: TypographyElement) {
  const level = HEADING_LEVEL[as];
  return level ? ({ accessibilityRole: 'header' as const, 'aria-level': level }) : {};
}

type VariantProps = TypographyProps & { baseClassName: string; defaultAs: TypographyElement };

function Typography({ baseClassName, defaultAs, className, children, style, as, ...rest }: VariantProps) {
  return (
    <Text {...semantics(as ?? defaultAs)} className={cn(baseClassName, className)} style={style} {...rest}>
      {children}
    </Text>
  );
}

export const Heading1 = ({ as = 'h1', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h1"
    baseClassName="font-inter-bold text-[28px] md:text-[32px] lg:text-[52px] leading-[34px] md:leading-[45px] lg:leading-[74px] text-label"
  />
);

export const Heading2 = ({ as = 'h2', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h2"
    baseClassName="font-inter-bold text-[28px] sm:text-4xl lg:text-[46px] leading-[34px] sm:leading-[51px] lg:leading-[65px] text-label"
  />
);

export const Heading3 = ({ as = 'h3', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h3"
    baseClassName="font-inter-bold text-2xl md:text-3xl lg:text-[32px] leading-[29px] md:leading-[43px] lg:leading-[45px] text-label"
  />
);

export const Heading4 = ({ as = 'h4', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h4"
    baseClassName="font-inter-bold text-xl md:text-2xl lg:text-[28px] leading-[24px] md:leading-[34px] lg:leading-[40px] text-label"
  />
);

export const Heading5 = ({ as = 'h5', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h5"
    baseClassName="font-inter-bold text-xl lg:text-2xl leading-[24px] lg:leading-[34px] text-label"
  />
);

export const Heading6 = ({ as = 'h6', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="h6"
    baseClassName="font-inter-bold text-base lg:text-xl leading-[19px] lg:leading-[28px] text-label"
  />
);

export const Paragraph = ({ as = 'p', ...props }: TypographyProps) => (
  <Typography
    {...props}
    as={as}
    defaultAs="p"
    baseClassName="font-inter text-[15px] md:text-base lg:text-lg leading-[22px] md:leading-[23px] lg:leading-[26px] text-label-secondary"
  />
);
