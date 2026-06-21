import { LightningElement } from 'lwc';

export default class ChildToParent extends LightningElement {
    handleClick() {
        const event =
            new CustomEvent('sendmessage');
        this.dispatchEvent(event);
    }
}