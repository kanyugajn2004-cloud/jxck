
        document.getElementById('skillsForm').addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const age = document.getElementById('age').value;
            
            // Get checked skills
            const skillCheckboxes = document.querySelectorAll('input[name="skills"]:checked');
            const skills = Array.from(skillCheckboxes).map(checkbox => checkbox.value);
            
            
            
            // Create the result message
            let resultMessage = `My name is ${name}. I am ${age} years old `;
            
            

            // Display the result
            const resultDiv = document.getElementById('result');
            resultDiv.innerHTML = `<p>${resultMessage}</p>`;
            resultDiv.classList.remove('placeholder-text');
            
            // Scroll to result section
            document.querySelector('.result-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    