<script setup>

import { ref } from 'vue'
import {  useRouter } from 'vue-router'
const route = useRouter()
import { useAppStore } from '@/stores/app'
import botoVotar from '@/components/botoVotar.vue'
import { onMounted, onUnmounted } from 'vue'

import WebSocketService from '@/services/WebSocketService';
let wsService;


import ChartComponent from '@/components/ChartComponent.vue';

const options = ref(['Opció 1', 'Opció 2', 'Opció 3', 'Opció 4']);
const store = useAppStore()

onMounted(() => {
   const store = useAppStore()
    if ( store.isLoggedIn==false){
        alert("No has fet login!")
        route.push('/')
      }
      wsService = new WebSocketService('ws://localhost:3000');
      wsService.connect();
    })

onUnmounted(()=>{
  if(wsService){
    wsService.disconnect();
    }
});

function gestioVot(id){
  console.log("vot")
  if (id !== -1 && wsService) {
    console.log('El padre diu Vot enviat a ' + id)
    wsService.sendVote(id);
  }
}

</script>


<template>
  <div >
    <v-row>
      <v-col cols="12">
        GRAFICS
        <ChartComponent />
      </v-col>
    </v-row>
    <v-row>
      <v-col v-for="(actual, index) in options" :key="index">
        <botoVotar 
        :voteCount="store.votos[index]"
        :id="index"
        @votar="gestioVot">
        {{ actual }}
        </botoVotar>
      </v-col>
    </v-row>
    Votaciones
  </div>
</template>

<style>

</style>