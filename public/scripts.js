// // submit form when click on "Enviar" button
// async function submitForm(event) {
//     event.preventDefault();
//     console.log('submitForm called');
//     const selectedLanguages = Array.from(document.querySelectorAll('input[name="language"]:checked')).map(input => input.value);
//     const language = selectedLanguages.join(', ');

//     // Send the selected languages to the server using fetch
//     const response = await fetch('/selector-lenguajes', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ language })
//     });
//     const html = await response.text();
//     document.open();
//     document.write(html);
//     document.close();
// }

// // add event listener to the submit button
// document.getElementById('submit-button').addEventListener('click', submitForm);
