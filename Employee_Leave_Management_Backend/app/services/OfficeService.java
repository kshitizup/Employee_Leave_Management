package services;

import com.google.inject.ImplementedBy;
import com.smartcoin.db.services.ModelService;
import models.Office;
import services.impl.OfficeServiceImpl;

import java.util.List;

@ImplementedBy(OfficeServiceImpl.class)
public interface OfficeService extends ModelService<Long, Office> {
    Office createOffice(String name, String location);
    void deleteById(Long id);
    List<Office> findAll();;
}