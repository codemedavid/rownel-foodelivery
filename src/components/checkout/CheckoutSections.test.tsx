import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DeliveryModePicker } from './CheckoutSections';

const baseProps = {
  value: 'priority' as const,
  priorityFee: 85,
  economyFee: 40,
  hasAddress: true,
};

describe('DeliveryModePicker', () => {
  it('offers Rush and Pasabay with their own fees when a store has a Pasabay rate', () => {
    const onChange = vi.fn();
    render(<DeliveryModePicker {...baseProps} hasEconomy onChange={onChange} />);

    const rush = screen.getByRole('button', { name: /Rush/ });
    const pasabay = screen.getByRole('button', { name: /Pasabay/ });
    expect(rush).toHaveTextContent('₱85.00');
    expect(pasabay).toHaveTextContent('₱40.00');

    fireEvent.click(pasabay);
    expect(onChange).toHaveBeenCalledWith('economy');
  });

  it('hides Pasabay instead of showing a dead ₱0 option when no store offers it', () => {
    render(<DeliveryModePicker {...baseProps} hasEconomy={false} onChange={() => {}} />);

    expect(screen.getByRole('button', { name: /Rush/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Pasabay/ })).toBeNull();
  });

  it('asks for an address rather than quoting ₱0 before there is a drop-off', () => {
    render(<DeliveryModePicker {...baseProps} hasEconomy hasAddress={false} onChange={() => {}} />);

    expect(screen.getAllByText('Set address')).toHaveLength(2);
    expect(screen.queryByText('₱0.00')).toBeNull();
  });
});
