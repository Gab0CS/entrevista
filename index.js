function handleButtonClick() {
    const link = document.querySelector('a');
    link.textContent = 'Link Clicked!';
    link.href = 'https://example.com';
    alert('Button was clicked!');
}

document.getElementById('actionButton').addEventListener('click', handleButtonClick);