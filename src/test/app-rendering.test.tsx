import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '@/App';
import { APP_RELEASES } from '@/config/app-releases';
import i18n from '@/i18n';

describe('KMC Clean City Landing App', () => {
  beforeEach(async () => {
    window.history.pushState({}, '', '/');
    await i18n.changeLanguage('en');
  });

  it('renders homepage hero, all three separate ecosystem applications, and switches languages in place', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /Building a Cleaner Kakinada, Together\./i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Klean Kakinada').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('KMC Sanitation Staff').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('KMC Admin Portal').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText(/Staff accounts are created by authorized administrators\./i),
    ).toBeInTheDocument();

    const teluguButtons = screen.getAllByRole('button', { name: 'తెలుగు' });
    await user.click(teluguButtons[0]!);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /శుభ్రమైన కాకినాడను కలిసి నిర్మిద్దాం\./i }),
      ).toBeInTheDocument();
    });
    expect(window.location.pathname).toBe('/');
  });

  it('displays verified APK metadata and checksums on /downloads without broken download links', async () => {
    window.history.pushState({}, '', '/downloads');
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: /Download Center/i }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(APP_RELEASES.citizen.packageName)).toBeInTheDocument();
    expect(screen.getByText(APP_RELEASES.staff.packageName)).toBeInTheDocument();
    expect(screen.getByText(APP_RELEASES.citizen.sha256)).toBeInTheDocument();
    expect(screen.getByText(APP_RELEASES.staff.sha256)).toBeInTheDocument();

    const citizenDownload = screen.getByRole('link', { name: /Download Klean Kakinada APK/i });
    const staffDownload = screen.getByRole('link', { name: /Download Staff APK/i });
    expect(citizenDownload).toHaveAttribute('href', '/downloads/klean-kakinada-v1.0.0.apk');
    expect(citizenDownload).toHaveAttribute('download', 'klean-kakinada-v1.0.0.apk');
    expect(staffDownload).toHaveAttribute('href', '/downloads/kmc-sanitation-staff-v1.0.0.apk');
    expect(staffDownload).toHaveAttribute('download', 'kmc-sanitation-staff-v1.0.0.apk');

    const anchors = screen.getAllByRole('link');
    anchors.forEach((a) => {
      expect(a.getAttribute('href')).not.toBe('#');
    });
  });

  it('renders Privacy Policy and About pages accurately via direct routes', async () => {
    window.history.pushState({}, '', '/privacy');
    const { unmount } = render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Privacy Policy' }, { timeout: 5000 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/submit-data-subject-request/i)).toBeInTheDocument();
    unmount();

    window.history.pushState({}, '', '/about');
    render(<App />);
    expect(
      await screen.findByRole(
        'heading',
        {
          name: /Connecting People, Technology and Municipal Action\./i,
        },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();
  });
});
