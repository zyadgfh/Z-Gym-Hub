import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../src/app/page';
import { documentLanguage, documentDirection } from '../src/lib/site';

describe('Arabic foundation screen', () => {
  it('uses Arabic and RTL document settings', () => {
    expect(documentLanguage).toBe('ar');
    expect(documentDirection).toBe('rtl');
  });
  it('discloses incomplete functionality instead of fake business metrics', () => {
    render(<Home />);
    expect(
      screen.getByRole('heading', { level: 1, name: /كل إدارة جيمك/ }),
    ).toBeInTheDocument();
    expect(screen.getByText('بيئة تأسيس · ليست للإنتاج')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /راجع خطة التنفيذ/ }),
    ).toHaveAttribute('href', '#roadmap');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.getByText(/لا تستقبل هذه النسخة بيانات/)).toBeInTheDocument();
  });
});
