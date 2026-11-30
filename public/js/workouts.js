// Workout search and muscle group filtering

let search = document.getElementById('searchWorkout');
let muscleFilter = document.getElementById('muscleFilter');
let rows = document.querySelectorAll('.workout-row');

function filterWorkouts() {

    let searchValue = search.value.toLowerCase();
    let selectedMuscle = muscleFilter.value;

    rows.forEach(function(row) {

        let exercise = row.cells[0].textContent.toLowerCase();
        let muscle = row.cells[1].textContent.trim();

        let matchesSearch = exercise.includes(searchValue);

        let matchesMuscle = selectedMuscle === ''
            || muscle === selectedMuscle;

        if (matchesSearch && matchesMuscle) {
            row.classList.remove('d-none');
        }
        else {
            row.classList.add('d-none');
        }
    });
}

// Filter whenever the user types or selects a muscle group
search.addEventListener('input', filterWorkouts);
muscleFilter.addEventListener('change', filterWorkouts);