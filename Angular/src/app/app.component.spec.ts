import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import ObjectFileSystemProvider from 'devextreme/file_management/object_provider';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the DevExtreme widget', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    Object.assign(fixture.componentInstance, {
      fileSystemProvider: new ObjectFileSystemProvider({ data: [{ name: 'Documents', isDirectory: true }] }),
    });
    const element = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
    await vi.waitFor(() => {
      expect(element.querySelector('#file-manager .dx-data-row')?.textContent).toContain('Documents');
    });
  });
});
