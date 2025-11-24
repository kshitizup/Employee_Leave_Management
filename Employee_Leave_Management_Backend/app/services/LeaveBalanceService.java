package services;

import com.google.inject.ImplementedBy;
import models.LeaveBalance;
import models.LeavePolicy;
import services.impl.LeaveBalanceResetServiceImpl;
import services.impl.LeaveBalanceServiceImpl;
import com.smartcoin.db.services.ModelService;

import java.util.List;

@ImplementedBy(LeaveBalanceServiceImpl.class)
public interface LeaveBalanceService extends ModelService<Long, LeaveBalance> {
    List<LeaveBalance> findByEmployeeId(Long employeeId);
    void deleteById(Long id);
    List<LeaveBalance> findAll();
}

