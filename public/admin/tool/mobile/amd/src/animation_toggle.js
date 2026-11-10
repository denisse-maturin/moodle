// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Play and pause control for the Premium feature animations in the Mobile app settings.
 *
 * @module     tool_mobile/animation_toggle
 * @copyright  2026 Denisse Maturin
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

const SELECTORS = {
    TOGGLE: '[data-action="tool-mobile-animation-toggle"]',
    REGION: '[data-region="tool-mobile-animation"]',
};

let initialised = false;

/**
 * Play or pause the animation that belongs to a toggle button.
 *
 * @param {HTMLElement} button The toggle button.
 */
const toggleAnimation = (button) => {
    const region = button.closest(SELECTORS.REGION);
    if (!region) {
        return;
    }

    const playing = region.classList.toggle('is-playing');
    const label = playing ? button.dataset.pauseLabel : button.dataset.playLabel;
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);

    const icon = button.querySelector('i');
    icon.classList.toggle('fa-play', !playing);
    icon.classList.toggle('fa-pause', playing);
};

/**
 * Initialise the play and pause controls on the page.
 */
export const init = () => {
    if (initialised) {
        return;
    }
    initialised = true;

    document.addEventListener('click', (e) => {
        const button = e.target.closest(SELECTORS.TOGGLE);
        if (button) {
            toggleAnimation(button);
        }
    });
};
