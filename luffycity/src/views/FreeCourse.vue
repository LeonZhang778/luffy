<template>
    <div>
        <Header></Header>
        <img src="@/assets/img/free.png" alt="" height="500px" width="100%" style="margin-top: 100px;margin-bottom: 250px">
        <Footer></Footer>
    </div>
</template>

<script>

    import Header from "@/components/Header"
    import Footer from "@/components/Footer"

    export default {
        name: "ActualCourse",
        components: {
            Header,
            Footer,
        }
    }
</script>

<style scoped>

</style>