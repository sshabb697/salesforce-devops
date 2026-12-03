import { createElement } from 'lwc';
import ProjectHealthCard from 'c/projectHealthCard';

describe('c-project-health-card', () => {
    afterEach(() => {
        while (document.body.firstChild)
            document.body.removeChild(document.body.firstChild);
    });

    it('shows the project name, health and status', async () => {
        const el = createElement('c-project-health-card', {
            is: ProjectHealthCard
        });
        el.projectName = 'Website Refresh';
        el.health = 'Red';
        el.status = 'Open';
        document.body.appendChild(el);
        await Promise.resolve();
        expect(el.shadowRoot.querySelector('p').textContent).toBe(
            'Website Refresh is Red (Open)'
        );
    });
});
