import React from 'react';
import { render } from '@utils/test-utils';
import { StatusChip } from '@components/StatusChip';

describe('StatusChip', () => {
  it('renders correctly with New status', () => {
    const { getByText } = render(<StatusChip status="New" />);
    expect(getByText('New')).toBeTruthy();
  });

  it('renders correctly with InUse status', () => {
    const { getByText } = render(<StatusChip status="InUse" />);
    expect(getByText('InUse')).toBeTruthy();
  });

  it('renders correctly with Broken status', () => {
    const { getByText } = render(<StatusChip status="Broken" />);
    expect(getByText('Broken')).toBeTruthy();
  });
});
