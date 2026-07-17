document.getElementById('checkBtn').addEventListener('click', suggestColleges);

function suggestColleges() {
  const physics = parseFloat(document.getElementById('physics').value);
  const chemistry = parseFloat(document.getElementById('chemistry').value);
  const maths = parseFloat(document.getElementById('maths').value);
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = '';

  if ([physics, chemistry, maths].some(sub => isNaN(sub) || sub < 0 || sub > 100)) {
    resultDiv.innerHTML = '<p style="color:red;">Please enter valid marks (0-100) for all subjects.</p>';
    return;
  }

  const cutoff = maths + (physics * 0.5) + (chemistry * 0.5);

  let colleges = [];
  if(cutoff > 180) {
    colleges = [
      {name:'Anna University', logo:'anna university.jpg'},
      {name:'MIT', logo:'mit.jpg'},
      {name:'SSN', logo:'ssn.jpg'},
      {name:'CIT', logo:'cit.jpg'},
      {name:'Rajalakshmi College', logo:'rec.jpg'}
    ];
  } else if(cutoff > 170) {
    colleges = [
      {name:'Sai Ram College', logo:'sairam.jpg'},
      {name:'Rajalakshmi Institute', logo:'rit.jpg'},
      {name:"St. Joseph's College", logo:'sjec.jpg'},
      {name:'Saveetha College', logo:'saveetha.jpg'},
      {name:'Vel Tech', logo:'veltech.jpg'}
    ];
  } else {
    colleges = [{name:'Local Colleges', logo:'local.jpg'}];
  }

  resultDiv.innerHTML = `<p>Your weighted cutoff: <strong>${cutoff.toFixed(1)}</strong></p>`;
  resultDiv.innerHTML += `<p>Suggested Colleges:</p>`;
  colleges.forEach(college => {
    resultDiv.innerHTML += `<div class="college"><img src="${college.logo}" alt="${college.name} logo">${college.name}</div>`;
  });
}
