import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { choiceParam, listParam, textParam } from '@shared/utils/query-codec';
import { queryState } from './query-state';

const isColor = (value: string): value is 'red' | 'blue' => value === 'red' || value === 'blue';
const colors = listParam(isColor);
const view = choiceParam(['grid', 'list'], 'grid');

describe('query param codecs', () => {
  it('drops unknown, duplicate and empty values', () => {
    expect(colors.parse('blue,green,blue,,red')).toEqual(['blue', 'red']);
    expect(colors.parse(null)).toEqual([]);
    expect(view.parse('table')).toBe('grid');
    expect(textParam.parse('  acme ')).toBe('acme');
  });

  it('writes defaults as null so they leave the URL', () => {
    expect(colors.format([])).toBeNull();
    expect(colors.format(['red', 'blue'])).toBe('red,blue');
    expect(view.format('grid')).toBeNull();
    expect(view.format('list')).toBe('list');
    expect(textParam.format('  ')).toBeNull();
  });
});

@Component({ template: '' })
class Page {
  readonly view = queryState('view', view);
}

describe('queryState', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Page }])],
    });
  });

  it('reads the URL and writes back without touching other params', async () => {
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/accounts/1?view=list&q=acme', Page);
    expect(page.view.value()).toBe('list');

    page.view.set('grid');
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/accounts/1?q=acme');
    expect(page.view.value()).toBe('grid');
  });
});
