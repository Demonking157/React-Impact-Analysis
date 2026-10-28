import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Reports from '../src/pages/Reports';

describe('Reports', () => {
  it('shows the reports heading', () => {
    render(<Reports />);

    expect(screen.getByRole('heading', { name: 'Reports' })).toBeInTheDocument();
  });

  it('filters reports by search text and status', async () => {
    render(<Reports />);

    await screen.findByText('Customer Usage');
    expect(screen.getByText('Analytics Team')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search reports' }), {
      target: { value: 'finance' },
    });

    expect(screen.getByText('Monthly Revenue')).toBeInTheDocument();
    expect(screen.queryByText('Customer Usage')).not.toBeInTheDocument();

    fireEvent.change(screen.getByRole('combobox', { name: 'Filter by status' }), {
      target: { value: 'Ready' },
    });

    await waitFor(() => {
      expect(screen.getByText('No reports found.')).toBeInTheDocument();
    });
  });

  it('shows only reports that match the selected status', async () => {
    render(<Reports />);

    await screen.findByText('Customer Usage');
    fireEvent.change(screen.getByRole('combobox', { name: 'Filter by status' }), {
      target: { value: 'Ready' },
    });

    const table = screen.getByRole('table');
    expect(within(table).getByText('Customer Usage')).toBeInTheDocument();
    expect(within(table).getByText('Service Health')).toBeInTheDocument();
    expect(within(table).queryByText('Monthly Revenue')).not.toBeInTheDocument();
  });
});
