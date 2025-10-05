// Al cargar la extensión, rellenar los mensajes guardados o predeterminados
document.addEventListener("DOMContentLoaded", async () => {
    const select = document.getElementById("mensajes");
    
    // Obtener mensajes guardados
    const { mensajes } = await chrome.storage.local.get("mensajes");
    const lista = mensajes || [
      { nombre: "Saludo", contenido: "Hola, ¿cómo estás?" },
      { nombre: "Info producto", contenido: "Te escribo para brindarte información sobre nuestros productos 📦" },
      { nombre: "Agradecimiento", contenido: "Gracias por tu tiempo 😊" }
    ];
  
    // Mostrar nombres en el desplegable
    lista.forEach(m => {
      const option = document.createElement("option");
      option.value = m.contenido;
      option.textContent = m.nombre;
      select.appendChild(option);
    });
  });
  
  // Guardar nuevo mensaje (nombre + contenido)
  document.getElementById("agregar").addEventListener("click", async () => {
    const nombre = document.getElementById("nombreMensaje").value.trim();
    const contenido = document.getElementById("contenidoMensaje").value.trim();
  
    if (!nombre || !contenido) {
      alert("Por favor completa el nombre y el contenido del mensaje.");
      return;
    }
  
    // Obtener y actualizar mensajes
    const stored = await chrome.storage.local.get("mensajes");
    const mensajes = stored.mensajes || [];
    mensajes.push({ nombre, contenido });
    await chrome.storage.local.set({ mensajes });
  
    // Agregar visualmente al select
    const select = document.getElementById("mensajes");
    const option = document.createElement("option");
    option.value = contenido;
    option.textContent = nombre;
    select.appendChild(option);
  
    // Limpiar campos
    document.getElementById("nombreMensaje").value = "";
    document.getElementById("contenidoMensaje").value = "";
  
    alert("✅ Mensaje guardado correctamente");
  });
  
  // Enviar mensaje
  document.getElementById("enviar").addEventListener("click", async () => {
    const telefono = document.getElementById("telefono").value.trim();
    const contenido = document.getElementById("mensajes").value;
  
    if (!telefono || !contenido) {
      alert("Completa el número y selecciona un mensaje.");
      return;
    }
  
    const numeroCompleto = `57${telefono}`;
    const url = `https://web.whatsapp.com/send?phone=${numeroCompleto}&text=${encodeURIComponent(contenido)}`;
  
    // Actualiza la pestaña actual
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await chrome.tabs.update(tab.id, { url });
  });
  