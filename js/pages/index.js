document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll("[id^=fave-]").forEach(checkbox => {
    checkbox.addEventListener('click', (event)=> {
      console.log(event.target);
      console.log(event.target.id)
      console.log(event.target.checked)
    })
  });
});
