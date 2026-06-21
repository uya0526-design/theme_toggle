function toggleSwitch() {
    const toggleSwitch = document.getElementById('toggle-switch');
    if (toggleSwitch.checked) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
}
