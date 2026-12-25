import { render, waitFor } from '@testing-library/react';
import App from './App.tsx';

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

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ active: true }),
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

test('renders the DevExtreme widget', async () => {
  const { container } = render(<App />);
  await waitFor(() => {
    expect(container.querySelector('.dx-filemanager .dx-data-row')).toHaveTextContent('Documents');
  });
});
