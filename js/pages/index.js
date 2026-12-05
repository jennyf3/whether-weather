document.addEventListener('DOMContentLoaded', () => {

  const favouriteImage = '/images/heart-filled.png';
  const notFavouriteImage = '/images/heart-blank.png';

  document.querySelectorAll("[id^=fave-]").forEach(checkbox => {

    checkbox.addEventListener('click', (event) => {

      const checkboxElement = event.target;
      const cityName = checkboxElement.id.replace('fave-', '');

      const heart = document.getElementById(`heart-${cityName}`);

      const isAlreadyFavourite =
        localStorage.getItem(cityName) === 'true';

      const isNowFavourite = !isAlreadyFavourite;

      heart.src = isNowFavourite
        ? favouriteImage
        : notFavouriteImage;

      console.log(
        `setting ${cityName} to be a favourite - ${isNowFavourite}`
      );

      localStorage.setItem(cityName, isNowFavourite);

    });

  });

  document.querySelectorAll("[id^=fave-]").forEach(checkbox => {

    const cityName = checkbox.id.replace('fave-', '');

    const heart = document.getElementById(`heart-${cityName}`);

    const isFavourite =
      localStorage.getItem(cityName) === 'true';

    heart.src = isFavourite
      ? favouriteImage
      : notFavouriteImage;

  });

});