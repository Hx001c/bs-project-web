<template>
  <div class="app-container">
    <el-form label-width="120px" :rules="rules" :model="hospset" ref="hospset">
      <el-form-item label="医院名称" prop="hosname">
        <el-input v-model="hospset.hosname" />
      </el-form-item>
      <el-form-item label="医院编号" prop="hoscode">
        <el-input v-model="hospset.hoscode" />
      </el-form-item>
      <el-form-item label="api地址" prop="apiUrl">
        <el-input v-model="hospset.apiUrl" />
      </el-form-item>
      <el-form-item label="联系人" prop="contactsName">
        <el-input v-model="hospset.contactsName" />
      </el-form-item>
      <el-form-item label="电话" prop="contactsPhone">
        <el-input v-model="hospset.contactsPhone" />
      </el-form-item>
      <el-form-item>
        <el-button
          :disabled="saveBtnDisabled"
          type="primary"
          @click="saveOrUpdate('hospset')"
          >保存</el-button
        >
        <el-button @click="resetForm('hospset')">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import hospset from "@/api/hospset.js";
export default {
  data() {
    return {
      hospset: {},
      rules: {
        hosname: [
          { required: true, message: "请输入医院名称", trigger: "blur" },
          // { min: 3, max: 5, message: "长度在 3 到 10 个字符", trigger: "blur" },
        ],
        hoscode: [
          { required: true, message: "请输入医院名称", trigger: "blur" },
        ],
        apiUrl: [],
        contactsName: [],
        contactsPhone: [],
      },
      saveBtnDisabled: false,
    };
  },
  methods: {
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    saveOrUpdate(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.saveBtnDisabled = true;
          if (this.hospset.id) {
            hospset.updateHospset(this.hospset).then(resp=>{
               if (resp.code === 20000) {
                this.$message({
                  type: "success",
                  message: "保存成功!",
                });
                this.saveBtnDisabled = false;
                this.$router.push({ path: "/hospset/list" });
              } else {
                this.$message({
                  type: "error",
                  message: "保存失败!",
                });
              }
            })
          } else {
            hospset.saveHospset(this.hospset).then((resp) => {
              if (resp.code === 20000) {
                this.$message({
                  type: "success",
                  message: "保存成功!",
                });
                this.saveBtnDisabled = false;
                this.$router.push({ path: "/hospset/list" });
              } else {
                this.$message({
                  type: "error",
                  message: "保存失败!",
                });
              }
            });
          }
        } else {
          this.$message.error("表单输入有误");
          return false;
        }
      });
    },
  },
  created() {
    if (this.$route.params && this.$route.params.id) {
      var id = this.$route.params.id;
      hospset.getHospsetaById(id).then((resp) => {
        this.hospset = resp.data.data;
        console.log(this.hospset);
      });
    }
  },
};
</script>
