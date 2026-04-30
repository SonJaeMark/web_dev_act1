(() => {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      } else {
        // If valid, open the confirmation modal you made earlier
        const confirmModal = new bootstrap.Modal('#confirmModal')
        confirmModal.show()
      }
      form.classList.add('was-validated')
    }, false)
  })
})()
