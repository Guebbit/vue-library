import type { Controls } from '../types';

const card = { number: '5200828282828210', expiration: '10/30' };

/** What each kind of card needs; the types refuse the other one's fields. */
const asCard = { ...card, email: undefined };

const asEmail = { email: 'ada@example.com', number: undefined, expiration: undefined };

export default {
    UiCardCredit: {
        initial: { holder: 'Ada Lovelace', ...card },
        keeps: ['number', 'expiration', 'email'],
        brings: { 'mode=card': asCard, 'mode=unset': asCard, 'mode=email': asEmail },
        apart: [
            ['number', 'mode=email'],
            ['expiration', 'mode=email'],
            ['email', 'mode=card'],
            ['email', 'mode=unset']
        ],
        vars: {
            duration: '0.1s 3s',
            'wave-opacity': '0 1',
            'border-radius': '0px 40px',
            'wave-color': true,
            'chip-color': true,
            'chip-on-color': true,
            'main-color': true,
            'on-main-color': true
        },
        samples: {
            labels: {
                Italian: {
                    number: 'numero della carta',
                    holder: 'titolare',
                    expiration: 'scadenza',
                    securityCode: 'codice',
                    valid: 'VALIDA',
                    thru: 'FINO AL'
                }
            }
        },
        skip: {
            to: 'It takes a route of your app, and draws the same link as `href`. See [Links and the router](/guide/links).'
        }
    }
} satisfies Controls;
