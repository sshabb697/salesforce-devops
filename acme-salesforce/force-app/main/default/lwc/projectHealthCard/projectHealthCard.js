import { LightningElement, api } from 'lwc';

const TONE = {
    Green: 'slds-theme_success',
    Yellow: 'slds-theme_warning',
    Red: 'slds-theme_error'
};

export default class ProjectHealthCard extends LightningElement {
    @api health = 'Green';
    @api projectName = 'Sample Project';
    @api status = 'Open';

    get badgeClass() {
        const tone = TONE[this.health] || TONE.Green;
        return `slds-badge ${tone}`;
    }

    get summary() {
        return `${this.projectName} is ${this.health} (${this.status})`;
    }
}
