package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.LeaveBalance;
import models.LeavePolicy;

import services.impl.LeavePolicyServiceImpl;

import java.util.List;

@ImplementedBy(LeavePolicyServiceImpl.class)
public interface LeavePolicyService extends ModelService<Long, LeavePolicy> {
    LeavePolicy createLeavePolicy(String name, int totalLeaves,Long officeId);
    void deleteById(Long id);
    List<LeavePolicy> findAll();
    List<LeavePolicy> findByOfficeId(Long officeId);
}
