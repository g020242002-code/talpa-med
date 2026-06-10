const TALPAMED_CONFIG = {
  phoneDisplay: "+52 388 000 0000",
  phoneHref: "tel:+523880000000",
  address: "Calle Sidra 1, Colonia El Naranjo, Talpa de Allende, Jalisco.",
  mapsQuery: "Calle Sidra 1 Colonia El Naranjo Talpa de Allende Jalisco"
};

const specialties = [
  {
    name: "Dermatología",
    doctor: "Dra. Miroslava Villareal",
    description: "Piel, cabello, uñas y lesiones dermatológicas.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`
  },
  {
    name: "Traumatología y Ortopedia",
    doctor: "Dr. Agustín Gil",
    description: "Lesiones, articulaciones, huesos y dolor muscular.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/></svg>`
  },
  {
    name: "Cirugía Oncológica y Cirugía General",
    doctor: "Dr. Gabriel Becerra",
    description: "Valoración quirúrgica general y oncológica.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`
  },
  {
    name: "Angiología",
    doctor: "Dr. René Rojas",
    description: "Circulación, venas, arterias y padecimientos vasculares.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
  },
  {
    name: "Urología, Cirugía Laparoscópica y Robótica",
    doctor: "Dr. Héctor Remess",
    description: "Sistema urinario, salud masculina y cirugía de mínima invasión.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`
  },
  {
    name: "Ginecología y Obstetricia",
    doctor: "Dra. Isamar Aguilar",
    description: "Salud integral de la mujer, embarazo y seguimiento preventivo.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12z"/></svg>`
  },
  {
    name: "Gastroenterología",
    doctor: "Dr. Ricardo Antuña",
    description: "Sistema digestivo, gastritis, colon y malestares abdominales.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`
  },
  {
    name: "Pediatría y Neonatología",
    doctor: "Dra. Alejandra Ruelas",
    description: "Atención para recién nacidos, bebés, niños y adolescentes.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  },
  {
    name: "Medicina General",
    doctor: "Dra. Patricia Sánchez",
    description: "Médico cirujano y partero para consulta inicial y seguimiento familiar.",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`
  }
];

const availableSlots = ["09:00", "10:00", "11:00", "12:00", "17:00", "18:00", "19:00", "20:00"];
const storageKeys = {
  profile: "talpamed.profile",
  appointments: "talpamed.appointments",
  rentRequests: "talpamed.rentRequests"
};

const $ = (selector) => document.querySelector(selector);

// ===== INTRO ANIMATION =====
function initIntroAnimation() {
  const overlay = $("#introOverlay");
  if (!overlay) return;

  // Check if already seen in this session
  if (sessionStorage.getItem("talpamed.introSeen")) {
    overlay.classList.add("hidden");
    return;
  }

  // Prevent scrolling during intro
  document.body.style.overflow = "hidden";

  setTimeout(() => {
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
    sessionStorage.setItem("talpamed.introSeen", "true");
  }, 3200);
}

// ===== HEADER SCROLL EFFECT =====
function initHeaderScroll() {
  const header = $(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function initContact() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(TALPAMED_CONFIG.mapsQuery)}`;
  $("#headerCall").href = TALPAMED_CONFIG.phoneHref;
  $("#footerCall").href = TALPAMED_CONFIG.phoneHref;
  $("#footerCall").textContent = `Llamar ${TALPAMED_CONFIG.phoneDisplay}`;
  $("#addressText").textContent = TALPAMED_CONFIG.address;
  $("#mapsLink").href = mapsUrl;
  $("#mapPreview").href = mapsUrl;
}

function fillSpecialties() {
  const specialtyGrid = $("#specialtyGrid");
  const specialtySelect = $("#specialtySelect");

  specialtyGrid.innerHTML = specialties
    .map(
      ({ name, doctor, description, icon }) => `
        <article class="specialty-card" data-specialty="${name}">
          <strong>${name}</strong>
          <em>${doctor}</em>
          <span>${description}</span>
          <div class="card-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </div>
        </article>
      `
    )
    .join("");

  specialtySelect.innerHTML = specialties
    .map(({ name }) => `<option value="${name}">${name}</option>`)
    .join("");

  updateAssignedDoctor();
  initSpecialtyModal();
}

// ===== SPECIALTY MODAL =====
function initSpecialtyModal() {
  const modal = $("#specialtyModal");
  const closeBtn = $("#modalClose");
  const cards = document.querySelectorAll(".specialty-card");

  if (!modal || !closeBtn) return;

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const specialtyName = card.dataset.specialty;
      const specialty = specialties.find(s => s.name === specialtyName);
      if (!specialty) return;

      $("#modalTitle").textContent = specialty.name;
      $("#modalDoctor").textContent = specialty.doctor;
      $("#modalDescription").textContent = specialty.description;
      $("#modalIcon").innerHTML = specialty.icon;

      // Update CTA link
      const cta = $(".modal-cta");
      cta.href = "#agenda";
      cta.addEventListener("click", () => {
        modal.classList.remove("active");
        $("#specialtySelect").value = specialty.name;
        updateAssignedDoctor();
        refreshSlots();
        renderCalendar();
      });

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}

function setDateLimits() {
  const today = new Date().toISOString().split("T")[0];
  $("#appointmentDate").min = today;
  document.querySelector("[name='rentDate']").min = today;
}

function getAppointments() {
  return JSON.parse(localStorage.getItem(storageKeys.appointments) || "[]");
}

function saveAppointments(appointments) {
  localStorage.setItem(storageKeys.appointments, JSON.stringify(appointments));
}

function refreshSlots() {
  const date = $("#appointmentDate").value;
  const specialty = $("#specialtySelect").value;
  const appointments = getAppointments();
  const taken = new Set(
    appointments
      .filter((item) => item.date === date && item.specialty === specialty)
      .map((item) => item.time)
  );

  const options = availableSlots
    .filter((slot) => !taken.has(slot))
    .map((slot) => `<option value="${slot}">${slot}</option>`)
    .join("");

  $("#appointmentTime").innerHTML = options || `<option value="">Sin horarios disponibles</option>`;
}

function getDoctorForSpecialty(specialtyName) {
  return specialties.find(({ name }) => name === specialtyName)?.doctor || "Médico por asignar";
}

function updateAssignedDoctor() {
  const specialty = $("#specialtySelect").value;
  $("#assignedDoctor").innerHTML = `<span>Médico asignado</span><strong>${getDoctorForSpecialty(specialty)}</strong>`;
}

function renderAppointments() {
  const appointments = getAppointments().sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  const list = $("#appointmentsList");

  if (!appointments.length) {
    list.innerHTML = `<p class="status-message">Aún no hay citas registradas.</p>`;
    return;
  }

  list.innerHTML = appointments
    .map(
      (item) => `
        <article class="appointment-item">
          <strong>${item.specialty}</strong>
          <span>${formatDate(item.date)} a las ${item.time}</span>
          <span>${item.patientName || "Paciente por confirmar"}</span>
          <span>Médico: ${item.doctor || getDoctorForSpecialty(item.specialty)}</span>
        </article>
      `
    )
    .join("");
}

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split("-");
  const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  return `${parseInt(day)} de ${months[parseInt(month) - 1]} de ${year}`;
}

function loadProfile() {
  const profile = JSON.parse(localStorage.getItem(storageKeys.profile) || "{}");
  Object.entries(profile).forEach(([key, value]) => {
    const field = document.querySelector(`[name="${key}"]`);
    if (field) field.value = value;
  });
}

function formToObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

// ===== VISUAL CALENDAR =====
let currentCalendarDate = new Date();

function initCalendar() {
  const prevBtn = $("#prevMonth");
  const nextBtn = $("#nextMonth");

  if (!prevBtn || !nextBtn) return;

  prevBtn.addEventListener("click", () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
    renderCalendar();
  });

  nextBtn.addEventListener("click", () => {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
    renderCalendar();
  });

  renderCalendar();
}

function renderCalendar() {
  const container = $("#calendarDays");
  const monthLabel = $("#calendarMonth");
  if (!container || !monthLabel) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();

  const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  monthLabel.textContent = `${months[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const appointments = getAppointments();
  const bookedDates = new Set(appointments.map(a => a.date));
  const selectedDate = $("#appointmentDate")?.value;

  let html = "";

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="calendar-day empty"></div>`;
  }

  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const dateObj = new Date(year, month, day);
    const isPast = dateObj < today;
    const isBooked = bookedDates.has(dateStr);
    const isSelected = dateStr === selectedDate;

    let classes = "calendar-day";
    if (isPast) classes += " past";
    else if (isSelected) classes += " selected";
    else if (isBooked) classes += " booked";
    else classes += " available";

    html += `<div class="${classes}" data-date="${dateStr}">${day}</div>`;
  }

  container.innerHTML = html;

  // Add click handlers
  container.querySelectorAll(".calendar-day.available, .calendar-day.booked").forEach(day => {
    day.addEventListener("click", () => {
      const date = day.dataset.date;
      $("#appointmentDate").value = date;
      refreshSlots();
      renderCalendar();
    });
  });
}

// ===== SUCCESS MODAL =====
function showSuccessModal(appointmentData) {
  const modal = $("#successModal");
  const details = $("#successDetails");
  const closeBtn = $("#successClose");

  if (!modal) return;

  details.innerHTML = `
    <p><strong>Especialidad:</strong> ${appointmentData.specialty}</p>
    <p><strong>Fecha:</strong> ${formatDate(appointmentData.date)}</p>
    <p><strong>Hora:</strong> ${appointmentData.time}</p>
    <p><strong>Médico:</strong> ${appointmentData.doctor}</p>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });
}

function setupForms() {
  $("#profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.setItem(storageKeys.profile, JSON.stringify(formToObject(event.currentTarget)));
    $("#profileStatus").textContent = "Perfil médico guardado correctamente.";
  });

  $("#appointmentForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const profile = JSON.parse(localStorage.getItem(storageKeys.profile) || "{}");
    const data = {
      ...formToObject(form),
      patientName: profile.patientName || "",
      createdAt: new Date().toISOString(),
      reminder: form.reminder.checked
    };

    if (!data.appointmentTime) {
      $("#appointmentStatus").textContent = "Selecciona un horario disponible.";
      return;
    }

    const appointments = getAppointments();
    const newAppointment = {
      specialty: data.specialty,
      date: data.appointmentDate,
      time: data.appointmentTime,
      doctor: getDoctorForSpecialty(data.specialty),
      notes: data.doctorNotes,
      patientName: data.patientName,
      reminder: data.reminder,
      createdAt: data.createdAt
    };

    appointments.push(newAppointment);
    saveAppointments(appointments);
    refreshSlots();
    renderAppointments();
    renderCalendar();

    // Show success modal instead of text message
    showSuccessModal(newAppointment);

    $("#appointmentStatus").textContent = "";
    form.reset();
    $("#specialtySelect").value = specialties[0].name;
    updateAssignedDoctor();
    refreshSlots();

    if (data.reminder && "Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
  });

  $("#rentForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const requests = JSON.parse(localStorage.getItem(storageKeys.rentRequests) || "[]");
    requests.push({ ...formToObject(event.currentTarget), createdAt: new Date().toISOString() });
    localStorage.setItem(storageKeys.rentRequests, JSON.stringify(requests));
    $("#rentStatus").textContent = "Solicitud registrada. TalpaMed podrá contactarte para confirmar disponibilidad.";
    event.currentTarget.reset();
  });

  $("#specialtySelect").addEventListener("change", () => {
    updateAssignedDoctor();
    refreshSlots();
  });
  $("#appointmentDate").addEventListener("change", () => {
    refreshSlots();
    renderCalendar();
  });
}

// ===== INITIALIZE =====
initIntroAnimation();
initHeaderScroll();
initContact();
fillSpecialties();
setDateLimits();
loadProfile();
setupForms();
initCalendar();
refreshSlots();
renderAppointments();