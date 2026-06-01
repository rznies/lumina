import React from 'react';
import renderer from 'react-test-renderer';
import { FocusRing } from '../FocusRing';

// Mock Reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

describe('FocusRing', () => {
  it('renders correctly', () => {
    const tree = renderer.create(
      <FocusRing progress={0.5} isActive={true} color="#FF3B30" />
    ).toJSON();
    expect(tree).toBeTruthy();
  });
});
