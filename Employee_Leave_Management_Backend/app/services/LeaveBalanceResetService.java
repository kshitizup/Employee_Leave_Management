package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.LeaveBalance;
import services.impl.LeaveBalanceResetServiceImpl;

@ImplementedBy(LeaveBalanceResetServiceImpl.class)
public interface LeaveBalanceResetService extends ModelService<Long, LeaveBalance> {
    void resetUsedLeavesForNewYear();
    void scheduleYearlyLeaveBalanceReset();
}
