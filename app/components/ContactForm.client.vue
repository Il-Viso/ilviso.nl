<script setup lang="ts">
const props = defineProps<{ to: string }>()

// ponytail: no mail backend yet; the form opens the visitor's mail app with the message filled in.
// Upgrade path: a server route (server/api/contact.post.ts) that sends via SMTP / a mail API, set as the form endpoint.
function send(form$: { data: Record<string, string> }) {
  const { naam, telefoon, email, onderwerp, bericht } = form$.data
  const body = `${bericht}\n\n${naam}\nTelefoon: ${telefoon}\nE-mail: ${email}`
  window.location.href = `mailto:${props.to}?subject=${encodeURIComponent(onderwerp || `Contactformulier: ${naam}`)}&body=${encodeURIComponent(body)}`
}
</script>

<template>
  <!-- .contact-form: Vueform theme colors (main.css) -->
  <Vueform
    class="contact-form"
    :endpoint="false"
    @submit="send"
  >
    <TextElement
      name="naam"
      label="Naam"
      rules="required"
      autocomplete="name"
    />
    <TextElement
      name="telefoon"
      label="Telefoon"
      input-type="tel"
      rules="required"
      autocomplete="tel"
    />
    <TextElement
      name="email"
      label="E-mail"
      input-type="email"
      rules="required|email"
      autocomplete="email"
    />
    <TextElement
      name="onderwerp"
      label="Onderwerp"
    />
    <TextareaElement
      name="bericht"
      label="Bericht"
      rules="required"
    />
    <ButtonElement
      name="verzenden"
      button-label="Verzenden"
      submits
      full
    />
  </Vueform>
</template>
