<template>
  <div class="app-container">
    <el-form :inline="true" :model="searchObject" class="demo-form-inline">
      <el-form-item label="医院名称">
        <el-input
          v-model="searchObject.hosname"
          placeholder="医院名称"
        ></el-input>
      </el-form-item>
      <el-form-item label="医院编号">
        <el-input
          v-model="searchObject.hoscode"
          placeholder="医院编号"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="queryByCondition(searchObject)"
          >查询</el-button
        >
      </el-form-item>
      <el-button type="danger" @click="removeRows()">批量删除</el-button>
    </el-form>
    <el-table
      v-loading="listLoading"
      :data="hospsetInfos"
      element-loading-text="数据加载中"
      border
      fit
      highlight-current-row
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55"> </el-table-column>
      <el-table-column label="序号" width="70" align="center">
        <template slot-scope="scope">
          {{ (currentPage - 1) * pagesize + scope.$index + 1 }}
        </template>
      </el-table-column>

      <el-table-column prop="hosname" label="医院名称" width="180" />

      <el-table-column prop="hoscode" label="医院编号" width="160" />

      <el-table-column prop="apiUrl" label="医院URL地址" width="200" />

      <el-table-column prop="contactsName" label="联系人姓名" />
      <el-table-column prop="contactsPhone" label="联系人手机" />
      <el-table-column prop="status" label="状态">
        <template slot-scope="scope">
          {{ scope.row.status === 1 ? "可用" : "不可用" }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="600" align="center">
        <template slot-scope="scope">
          <router-link :to="'/hospset/edit/' + scope.row.id">
            <el-button type="primary" size="mini" icon="el-icon-edit"
              >修改</el-button
            >
          </router-link>

          <el-button
            type="danger"
            size="mini"
            icon="el-icon-delete"
            @click="removeHospSetById(scope.row.id)"
            >删除</el-button
          >
          <el-button
            v-if="scope.row.status == 1"
            type="primary"
            size="mini"
            icon="el-icon-delete"
            @click="lockHospSet(scope.row.id, 0)"
            >锁定</el-button
          >

          <el-button
            v-if="scope.row.status == 0"
            type="danger"
            size="mini"
            icon="el-icon-delete"
            @click="lockHospSet(scope.row.id, 1)"
            >取消锁定</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <div class="block">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :page-size="pagesize"
        layout="prev, pager, next, jumper"
        :total="total"
      >
      </el-pagination>
    </div>
  </div>
</template>
<script>
import hospset from "@/api/hospset.js";

export default {
  data() {
    return {
      multipleSelection: [],
      hospsetInfos: [],
      total: 0,
      searchObject: {
        hosname: "",
        hoscode: "",
      },
      pagesize: 3,
      currentPage: 1,
      listLoading: false,
      HospitalQueryVo: {},
    };
  },
  methods: {
    handleSizeChange(val) {
      this.currentPage = val;
      this.getHospSetList(val);
      console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.getHospSetList(val);
      console.log(`当前页: ${val}`);
    },
    getHospSetList(currentPage) {
      this.currentPage = currentPage;
      hospset
        .getHospsetPage(this.currentPage, this.pagesize, this.searchObject)
        .then((resp) => {
          console.log("在实例初始化之后调用，x请求");
          this.hospsetInfos = resp.data.rows;
          this.total = resp.data.total;
        });
    },
    queryByCondition(searchObject) {
      this.searchObject = searchObject;
      this.getHospSetList(this.currentPage);
    },
    removeHospSetById(id) {
      this.$confirm("此操作将删除该医院设置信息, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          hospset.deleteHospsetById(id).then((res) => {
            if (res.code === 20000) {
              this.$message({
                type: "success",
                message: "删除成功!",
              });
              this.getHospSetList(this.currentPage);
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    removeRows() {
      this.$confirm("此操作将删除医院是设置信息, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        //确定执行then方法
        var idList = [];
        //遍历数组得到每个id值，设置到idList里面
        for (var i = 0; i < this.multipleSelection.length; i++) {
          console.log(this.multipleSelection[i]);
          var obj = this.multipleSelection[i];
          var id = obj.id;
          idList.push(id);
        }
        //调用接口
        hospset.batchDeleteHospset(idList).then((response) => {
          //提示
          this.$message({
            type: "success",
            message: "删除成功!",
          });
          //刷新页面
          this.getHospSetList(this.currentPage);
        });
      });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    lockHospSet(id,status) {
      hospset.updateHospSetStatus(id,status).then((resp) => {
        if (resp.code === 20000) {
          this.$message({
            type: "success",
            message: "锁定成功!",
          });
          this.getHospSetList(this.currentPage);
        }else{
          this.$message({
            type: "error",
            message: "锁定失败!",
          });
        }
      });
    },
  },
  created() {
    this.getHospSetList(this.currentPage);
  },
};
</script>
