export const prepareLeadData = (formData) => {
  if (!formData) {
    throw new Error("Form data is required to prepare lead data.");
  }

  const preparedData = {
    description: formData.description || "",
    client: {
      firstName: formData.clientFirstName || "",
      lastName: formData.clientLastName || "",
      email: formData.clientEmail || "",
      phone: formData.clientPhone || "",
      address: {
        line1: formData.clientAddressLine1 || "",
        city: formData.clientCity || "",
        state: formData.clientState || "",
        country: formData.clientCountry || "",
        postalCode: formData.clientPostalCode || "",
      },
    },
    estimatedWorth: Number(formData.estimatedWorth) || 0,
    currency: formData.currency || "INR",
    status: formData.stage || "New",
    pipeline: {
      department: formData.department || "Sales",
      userType: formData.userType || "Inside Sales",
    },
    tags: formData.tags || [],
    timezone: formData.timezone || "Asia/Kolkata",
    closureDate: formData.closureDate || null,
    notes: formData.notes || "",
    priority: formData.priority || "Medium",
    followUpDate: formData.followUpDate || null,
    nextAction: formData.nextAction || "",
    customNextAction: formData.customNextAction || "",
    firmId: formData.firmId || localStorage.getItem("firmId") || "",
  };

  return preparedData;
};
