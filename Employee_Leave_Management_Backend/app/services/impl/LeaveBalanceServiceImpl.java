package services.impl;

import com.avaje.ebean.Ebean;
import com.google.inject.Inject;
import com.smartcoin.db.services.ModelServiceImpl;
import models.Employee;
import models.LeaveBalance;
import models.LeavePolicy;
import services.EmployeeService;
import services.LeaveBalanceService;
import services.LeavePolicyService;

import java.util.List;

public class LeaveBalanceServiceImpl  extends ModelServiceImpl<Long, LeaveBalance> implements LeaveBalanceService  {
//    @Inject
//    private LeavePolicyService leavePolicyService;
//    @Inject
//    private EmployeeService employeeService;
    @Override
    public LeaveBalance save(LeaveBalance entity) {
        entity.save();
        return entity;
    }

    @Override
    public LeaveBalance update(LeaveBalance entity) {
        entity.update();
        return entity;
    }

    @Override
    public void deleteById(Long id) {
        LeaveBalance.find.byId(id).delete();
    }

    @Override
    public LeaveBalance findById(Long id) {
        return LeaveBalance.find.byId(id);
    }

    @Override
    public List<LeaveBalance> findAll() {
        return LeaveBalance.find.all();
    }

    @Override
    public List<LeaveBalance> findByEmployeeId(Long employeeId) {
        return Ebean.find(LeaveBalance.class)
                .where().eq("employee.id", employeeId)
                .findList();
    }

}

