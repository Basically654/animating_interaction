<template>
  <div class="grid">
    <div
      v-for="card in cards"
      :key="card.id"
      class="flip-card"
      @click="flipCard(card)"
    >
      <div
        class="flip-card-inner"
        :class="{ flipped: card.flipped }"
      >
        <!-- FRONT -->
        <Card class="flip-card-front">
          <template #title>{{ card.title }}</template>
          <template #content>
            <p>{{ card.short }}</p>
          </template>
        </Card>

        <!-- BACK -->
        <Card class="flip-card-back">
          <template #title>Details</template>
          <template #content>
            <p>{{ card.details }}</p>
          </template>
        </Card>
      </div>
    </div>
  </div>
</template>

<script>
import Card from "primevue/card";

export default {
  components: { Card },

  data() {
    return {
      cards: [
        { id: 1, title: "Product 1", short: "Click to learn more", details: "This is product 1.", flipped: false },
        { id: 2, title: "Product 2", short: "Click to learn more", details: "This is product 2.", flipped: false },
        { id: 3, title: "Product 3", short: "Click to learn more", details: "This is product 3.", flipped: false },
        { id: 4, title: "Product 4", short: "Click to learn more", details: "This is product 4.", flipped: false },
        { id: 5, title: "Product 5", short: "Click to learn more", details: "This is product 5.", flipped: false },
        { id: 6, title: "Product 6", short: "Click to learn more", details: "This is product 6.", flipped: false },
        { id: 7, title: "Product 7", short: "Click to learn more", details: "This is product 7.", flipped: false },
        { id: 8, title: "Product 8", short: "Click to learn more", details: "This is product 8.", flipped: false }
      ]
    };
  },

  methods: {
    flipCard(card) {
      card.flipped = !card.flipped;
    }
  }
};
</script>