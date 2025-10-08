export function validateForm(formData) {
  const errors = {};
  if (!formData.fullName.trim()) errors.fullName = "Full name is required";
  if (!formData.email.trim()) errors.email = "Email is required";
  else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
    errors.email = "Invalid email";
  if (!formData.phone.trim()) errors.phone = "Phone is required";
  else if (!/^\d{10}$/.test(formData.phone))
    errors.phone = "Phone must be 10 digits";
  if (!formData.gender) errors.gender = "Gender is required";
  if (!formData.dob) errors.dob = "Date of birth is required";
  if (!formData.bio.trim()) errors.bio = "Short bio is required";
  if (!formData.resume) errors.resume = "Resume is required";
  else {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowedTypes.includes(formData.resume.type))
      errors.resume = "Only PDF or DOC/DOCX files allowed";
    else if (formData.resume.size > 2 * 1024 * 1024)
      errors.resume = "File size must be less than 2MB";
  }
  return errors;
}
