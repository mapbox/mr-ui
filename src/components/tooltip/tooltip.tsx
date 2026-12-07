import React, {
  ReactElement,
  ReactNode,
  ForwardedRef,
  forwardRef,
  isValidElement,
  Children,
  useRef
} from 'react';

import classnames from 'classnames';
import PropTypes from 'prop-types';
import { getTheme } from '../utils/styles';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';

export interface TooltipProps {
  children: ReactNode;
  content: ReactNode | (() => ReactNode);
  placement?: 'top' | 'bottom' | 'left' | 'right';
  alignment?: 'center' | 'start' | 'end';
  coloring?: 'light' | 'dark' | 'warning' | 'error';
  padding?: 'small' | 'none';
  textSize?: 'xs' | 's' | 'none';
  maxWidth?: 'small' | 'medium' | 'none';
  disabled?: boolean;
  ariaLabel?: string;
  zIndex?: number | string;
}

interface TooltipTriggerProps {
  children: ReactNode;
}

/**
 * Radix tooltip trigger for the `Tooltip` children. Disabled elements don't
 * fire pointer events, so following Radix's guidance a disabled child is
 * wrapped in a focusable `span` that acts as the trigger instead.
 */
const TooltipTrigger = forwardRef(
  (
    { children, ...props }: TooltipTriggerProps,
    ref: ForwardedRef<HTMLButtonElement>
  ) => {
    let child = Children.only(children);

    // @ts-ignore - React 19 types props as unknown
    if (isValidElement(child) && child.props.disabled) {
      child = (
        <span
          {...props}
          ref={ref}
          role="button"
          className="inline-block round-full"
          tabIndex={0}
        >
          {child}
        </span>
      );
    }

    return (
      <TooltipPrimitive.Trigger ref={ref} asChild>
        {child}
      </TooltipPrimitive.Trigger>
    );
  }
);

TooltipTrigger.displayName = 'TooltipTrigger';

/**
 * Wrap a trigger element so that when it is hovered or focused a tooltip
 * appears.
 */
export default function Tooltip({
  placement = 'top',
  alignment = 'center',
  coloring = 'light',
  disabled = false,
  padding = 'small',
  textSize = 's',
  maxWidth = 'medium',
  content,
  children,
  ariaLabel,
  zIndex = 'auto'
}: TooltipProps): ReactElement {
  const { background, borderColor, color, fill, shadowColor } =
    getTheme(coloring);
  const triggerRef = useRef(null);

  const bodyClasses = classnames(
    `${background} ${borderColor} ${color} border round`,
    {
      'txt-s': textSize === 's',
      'txt-xs': textSize === 'xs',
      'px12 py6': padding === 'small',
      wmax120: maxWidth === 'small',
      wmax240: maxWidth === 'medium'
    }
  );

  const getContent = () => {
    if (typeof content === 'function') {
      return content();
    }

    return content;
  };

  return (
    <TooltipPrimitive.Provider>
      <TooltipPrimitive.Root delayDuration={150}>
        {disabled ? (
          <>{children}</>
        ) : (
          <TooltipTrigger ref={triggerRef}>{children}</TooltipTrigger>
        )}
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            aria-label={ariaLabel}
            side={placement}
            align={alignment}
            sideOffset={6}
            className={bodyClasses}
            style={{
              filter: `drop-shadow(0 0 4px ${shadowColor})`,
              zIndex
            }}
          >
            {getContent()}
            <TooltipPrimitive.Arrow
              width={12}
              height={6}
              offset={6}
              fill={fill}
            />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}

Tooltip.propTypes = {
  /**
   * The trigger element.
   */
  children: PropTypes.oneOfType([PropTypes.func, PropTypes.node]).isRequired,
  /**
   * The tooltip content. This can either be a string, valid JSX, or a function
   * returning either.
   */
  content: PropTypes.oneOfType([PropTypes.func, PropTypes.node]).isRequired,
  /**
   * Placement of the tooltip in relation to the trigger element.
   */
  placement: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  /**
   * `'center'`, `'start'`, `'end'` Alignment of the tooltip's edge in relation to the trigger element.
   */
  alignment: PropTypes.oneOf(['center', 'start', 'end']),
  /**
   * If `true`, the tooltip will not appear.
   */
  disabled: PropTypes.bool,
  /**
   * `'light'`, `'dark'`, `'warning'`, or `'error'`.
   */
  coloring: PropTypes.oneOf(['light', 'dark', 'warning', 'error']),
  /**
   * `'xs'` (extra small), `'s'` (small), or `'none'` (no size class).
   */
  textSize: PropTypes.oneOf(['xs', 's', 'none']),
  /**
   * `'small'`, `'medium'`, or `'none'` (no `wmax*` class).
   */
  maxWidth: PropTypes.oneOf(['small', 'medium', 'none']),
  /**
   * `'small'` or `'none'`.
   */
  padding: PropTypes.oneOf(['small', 'none']),
  /**
   * Optionally provide a description of the tooltip content. By default,
   * screenreaders will announce the content inside the component.
   */
  ariaLabel: PropTypes.string,
  /**
   * z-index of the tooltip.
   */
  zIndex: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
};
