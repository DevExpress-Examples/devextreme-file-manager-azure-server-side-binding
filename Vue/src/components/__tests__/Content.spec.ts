import {
  describe, it, expect, vi, afterEach,
} from 'vitest';

import { mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

vi.mock('devextreme/file_management/remote_provider', async () => {
  const { default: ObjectFileSystemProvider } = await import('devextreme/file_management/object_provider');
  return {
    default: class extends ObjectFileSystemProvider {
      constructor() {
        super({ data: [{ name: 'Documents', isDirectory: true }] });
      }
    },
  };
});

describe('Content', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders properly', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ active: true }),
    }));
    const wrapper = mount(Content, { attachTo: document.body });
    await vi.waitFor(() => {
      expect(wrapper.find('.dx-filemanager .dx-data-row').text()).toContain('Documents');
    });
    wrapper.unmount();
  });
});
