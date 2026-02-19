(function () {
  'use strict';

  // Wait for DOM to be fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', transformGemstones);
  } else {
    transformGemstones();
  }

  function transformGemstones() {
    const gemstonesList = document.querySelector('.gemstones_list');

    if (!gemstonesList) {
      console.log('Gemstones list not found');
      return;
    }

    // Get all gemstone buttons
    const buttons = gemstonesList.querySelectorAll('button[data-img]');

    if (buttons.length === 0) {
      console.log('No gemstone buttons found');
      return;
    }

    // Create new grid container
    const gridContainer = document.createElement('div');
    gridContainer.className = 'gemstone-grid';

    // Transform each button
    buttons.forEach((button) => {
      const name = button.textContent.trim();
      const imageUrl = button.getAttribute('data-img');
      const gid = button.getAttribute('value');

      // Create grid item wrapper
      const gridItem = document.createElement('div');
      gridItem.className = 'gemstone-grid-item';

      // Clone the button to maintain form functionality
      const newButton = button.cloneNode(false);
      newButton.className = 'gemstone-button';

      // Create image element
      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = name;
      img.className = 'gemstone-image';
      img.loading = 'lazy';

      // Create name element
      const nameDiv = document.createElement('div');
      nameDiv.className = 'gemstone-name';
      nameDiv.textContent = name;

      // Assemble the structure
      newButton.appendChild(img);
      newButton.appendChild(nameDiv);
      gridItem.appendChild(newButton);
      gridContainer.appendChild(gridItem);
    });

    // Replace the old list with the new grid
    const parentForm = gemstonesList.closest('form');
    if (parentForm) {
      // Keep the form structure intact
      gemstonesList.parentNode.replaceChild(gridContainer, gemstonesList);
    }

    console.log(`Transformed ${buttons.length} gemstones into grid view`);
  }
})();
