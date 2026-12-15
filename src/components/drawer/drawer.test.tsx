import React from 'react';
import Drawer from './drawer';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Drawer', () => {
  const user = userEvent.setup();
  describe('basic', () => {
    const mockedOnExit = jest.fn();
    const props = {
      onExit: mockedOnExit,
      children: <div>Drawer body</div>,
      accessibleDescription: 'Drawer description'
    } as const;

    test('renders', () => {
      const { baseElement } = render(<Drawer {...props} />);
      expect(baseElement).toMatchSnapshot();
    });

    test('fires onExit', async () => {
      render(<Drawer {...props} />);
      await user.click(screen.getByTestId('drawer-overlay'));
      expect(mockedOnExit).toHaveBeenCalledTimes(1);
    });
  });

  describe('basic, left', () => {
    const mockedOnExit = jest.fn();
    const props = {
      onExit: mockedOnExit,
      children: <div>Drawer body</div>,
      side: 'left',
      accessibleDescription: 'Left drawer description'
    } as const;

    test('renders', () => {
      const { baseElement } = render(<Drawer {...props} />);
      expect(baseElement).toMatchSnapshot();
    });

    test('fires onExit', async () => {
      render(<Drawer {...props} />);
      await user.click(screen.getByTestId('drawer-overlay'));
      expect(mockedOnExit).toHaveBeenCalledTimes(1);
    });
  });

  describe('basic, right', () => {
    const mockedOnExit = jest.fn();
    const props = {
      onExit: mockedOnExit,
      children: <div>Drawer body</div>,
      side: 'right',
      accessibleDescription: 'Right drawer description'
    } as const;

    test('renders', () => {
      const { baseElement } = render(<Drawer {...props} />);
      expect(baseElement).toMatchSnapshot();
    });

    test('fires onExit', async () => {
      render(<Drawer {...props} />);
      await user.click(screen.getByTestId('drawer-overlay'));
      expect(mockedOnExit).toHaveBeenCalledTimes(1);
    });
  });

  test('themeContent color classes replace the default background and text color', () => {
    render(
      <Drawer
        onExit={jest.fn()}
        accessibleDescription="Themed drawer description"
        themeContent="bg-gray-dark color-white"
      >
        <div>Drawer body</div>
      </Drawer>
    );
    const content = screen.getByRole('dialog');
    expect(content).toHaveClass('bg-gray-dark', 'color-white');
    expect(content).not.toHaveClass('bg-white');
    expect(content).not.toHaveClass('color-text');
  });
});
